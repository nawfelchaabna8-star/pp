<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit(); }

// ============================================================
// DB CONNECTION
// ============================================================
$host   = "localhost";
$db     = "db_lab";
$user   = "root";
$pass   = "";
$charset= "utf8mb4";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=$charset", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    echo json_encode(["success" => false, "error" => "DB connection failed: " . $e->getMessage()]);
    exit();
}

$action = $_GET['action'] ?? '';
$body   = json_decode(file_get_contents("php://input"), true) ?? [];

// ============================================================
// ROUTER
// ============================================================
switch ($action) {

    // ----------------------------------------------------------
    // GET EQUIPES
    // ----------------------------------------------------------
    case 'get_equipes':
        $stmt = $pdo->query("
            SELECT e.id_equipe AS id, e.nomEquipe AS nom, e.axesRecherche,
                   CONCAT('EQ', e.id_equipe) AS code
            FROM equipe e
        ");
        $equipes = $stmt->fetchAll();
        echo json_encode(["success" => true, "equipes" => $equipes]);
        break;

    // ----------------------------------------------------------
    // GET CHERCHEURS (avec nom/prenom depuis utilisateur)
    // ----------------------------------------------------------
    case 'get_chercheurs':
        $stmt = $pdo->query("
            SELECT c.id_chercheur, c.id_equipe, c.nb_publications,
                   u.nom, u.prenom, u.email, u.grade
            FROM chercheur c
            JOIN utilisateur u ON u.id_user = c.id_user
        ");
        $chercheurs = $stmt->fetchAll();
        echo json_encode(["success" => true, "chercheurs" => $chercheurs]);
        break;

    // ----------------------------------------------------------
    // GET ALL PRODUCTIONS
    // ----------------------------------------------------------
    case 'get_all_productions':
        $stmt = $pdo->query("
            SELECT p.id_prod, p.titre, p.status, p.indication,
                   p.annee, p.type_prod, p.id_equipe, p.id_chercheur,
                   p.keywords, p.resume_abstract,
                   a.classe, a.impactFactor,
                   u.nom, u.prenom
            FROM production p
            JOIN chercheur c ON c.id_chercheur = p.id_chercheur
            JOIN utilisateur u ON u.id_user = c.id_user
            LEFT JOIN article a ON a.id_prod = p.id_prod
        ");
        $productions = $stmt->fetchAll();
        echo json_encode(["success" => true, "productions" => $productions]);
        break;

    // ----------------------------------------------------------
    // GET USERS (chercheurs + chefs equipe)
    // ----------------------------------------------------------
    case 'get_users':
        $stmt = $pdo->query("
            SELECT u.id_user, u.nom, u.prenom, u.email, u.role, u.grade,
                   c.id_equipe,
                   CASE WHEN u.role IN ('ChefEquipe','chefEquipe') THEN ce.id_equipe ELSE NULL END AS equipe_chef
            FROM utilisateur u
            LEFT JOIN chercheur c ON c.id_user = u.id_user
            LEFT JOIN chef_equipe ce ON ce.id_user = u.id_user
            WHERE u.role IN ('Chercheur','ChefEquipe','chefEquipe')
        ");
        $users = $stmt->fetchAll();
        // normalize: ajouter id_equipe pour chefs
        foreach ($users as &$u) {
            if ($u['equipe_chef']) $u['id_equipe'] = $u['equipe_chef'];
            unset($u['equipe_chef']);
        }
        echo json_encode(["success" => true, "users" => $users]);
        break;

    // ----------------------------------------------------------
    // CREATE EQUIPE
    // ----------------------------------------------------------
    case 'create_equipe':
        $nom  = trim($body['nom']  ?? '');
        $code = trim($body['code'] ?? '');
        $desc = trim($body['description'] ?? '');
        $id_user = intval($body['id_user'] ?? 0);

        if (!$nom || !$code) {
            echo json_encode(["success" => false, "error" => "Nom et code obligatoires"]);
            break;
        }

        // Récupérer id_chefLabo depuis chef_labo
        $stmt = $pdo->prepare("SELECT id_chefLabo FROM chef_labo WHERE id_user = ?");
        $stmt->execute([$id_user]);
        $chef = $stmt->fetch();

        if (!$chef) {
            echo json_encode(["success" => false, "error" => "Chef labo introuvable"]);
            break;
        }

        $stmt = $pdo->prepare("INSERT INTO equipe (nomEquipe, axesRecherche, id_chefLabo) VALUES (?, ?, ?)");
        $stmt->execute([$nom, $desc, $chef['id_chefLabo']]);
        echo json_encode(["success" => true, "id" => $pdo->lastInsertId()]);
        break;

    // ----------------------------------------------------------
    // UPDATE EQUIPE
    // ----------------------------------------------------------
    case 'update_equipe':
        $id   = intval($body['id_equipe'] ?? 0);
        $nom  = trim($body['nom']  ?? '');
        $desc = trim($body['description'] ?? '');

        if (!$id || !$nom) {
            echo json_encode(["success" => false, "error" => "Données manquantes"]);
            break;
        }

        $stmt = $pdo->prepare("UPDATE equipe SET nomEquipe = ?, axesRecherche = ? WHERE id_equipe = ?");
        $stmt->execute([$nom, $desc, $id]);
        echo json_encode(["success" => true]);
        break;

    // ----------------------------------------------------------
    // DELETE EQUIPE
    // ----------------------------------------------------------
    case 'delete_equipe':
        $id = intval($body['id_equipe'] ?? 0);
        if (!$id) { echo json_encode(["success" => false, "error" => "ID manquant"]); break; }

        // Vérifier pas de chercheurs dedans
        $stmt = $pdo->prepare("SELECT COUNT(*) AS cnt FROM chercheur WHERE id_equipe = ?");
        $stmt->execute([$id]);
        $cnt = $stmt->fetch()['cnt'];
        if ($cnt > 0) {
            echo json_encode(["success" => false, "error" => "Impossible: l'équipe a $cnt chercheur(s)"]);
            break;
        }

        $stmt = $pdo->prepare("DELETE FROM equipe WHERE id_equipe = ?");
        $stmt->execute([$id]);
        echo json_encode(["success" => true]);
        break;

    // ----------------------------------------------------------
    // NOMINER CHEF EQUIPE
    // ----------------------------------------------------------
    case 'nominer_chef':
        $id_user   = intval($body['id_user']   ?? 0);
        $id_equipe = intval($body['id_equipe'] ?? 0);

        if (!$id_user || !$id_equipe) {
            echo json_encode(["success" => false, "error" => "Champs obligatoires manquants"]);
            break;
        }

        // Changer le role en ChefEquipe
        $stmt = $pdo->prepare("UPDATE utilisateur SET role = 'ChefEquipe' WHERE id_user = ?");
        $stmt->execute([$id_user]);

        // Supprimer ancienne nomination pour cette équipe
        $stmt = $pdo->prepare("DELETE FROM chef_equipe WHERE id_equipe = ?");
        $stmt->execute([$id_equipe]);

        // Insérer nouvelle nomination
        $stmt = $pdo->prepare("INSERT INTO chef_equipe (dateNomination, id_user, id_equipe) VALUES (CURDATE(), ?, ?)");
        $stmt->execute([$id_user, $id_equipe]);

        echo json_encode(["success" => true]);
        break;

    // ----------------------------------------------------------
    // TOGGLE USER (activer/désactiver)
    // Comme la table utilisateur n'a pas de champ actif,
    // on gère via le role: "Chercheur_disabled" pour désactivé
    // ----------------------------------------------------------
    case 'toggle_user':
        $id_user = intval($body['id_user'] ?? 0);
        $active  = $body['active'] ?? true;

        if (!$id_user) { echo json_encode(["success" => false, "error" => "ID manquant"]); break; }

        // Récupérer le role actuel
        $stmt = $pdo->prepare("SELECT role FROM utilisateur WHERE id_user = ?");
        $stmt->execute([$id_user]);
        $u = $stmt->fetch();

        if (!$u) { echo json_encode(["success" => false, "error" => "Utilisateur introuvable"]); break; }

        if ($active) {
            // Activer: restaurer le role
            $newRole = str_replace('_disabled', '', $u['role']);
        } else {
            // Désactiver: suffixer le role
            $newRole = $u['role'] . '_disabled';
        }

        $stmt = $pdo->prepare("UPDATE utilisateur SET role = ? WHERE id_user = ?");
        $stmt->execute([$newRole, $id_user]);
        echo json_encode(["success" => true]);
        break;

    // ----------------------------------------------------------
    // DEFAULT
    // ----------------------------------------------------------
    default:
        echo json_encode(["success" => false, "error" => "Action inconnue: $action"]);
        break;
}
?>