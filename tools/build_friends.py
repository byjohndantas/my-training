from pathlib import Path
#!/usr/bin/env python3
"""
Copia o app do John (raiz do repositório) para os apps dos amigos.

Fluxo combinado: toda mudança é feita primeiro no app do John. Depois que ele
aprova, rodamos este script para levar a mesma versão para os amigos.

    python3 tools/build_friends.py

Cada amigo mantém: idioma (inglês), nome, foto, treinos, fotos dos exercícios,
chave de armazenamento (os dados salvos no celular dele) e arquivo de backup.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent

FRIENDS = {
    "john-nail": {
        "name": "John Nail", "firstName": "John", "photo": "./john-nail-profile.png", "codePrefix": "NAIL",
        "storageKey": "jd_my_training_john_nail_v1", "lang": "en",
        "deliverAllOn": "2026-12-10",  # entrega todas as medalhas acumuladas neste dia
    },
    "caio-menegao": {
        "name": "Caio Menegão", "firstName": "Caio", "photo": "./caio-menegao-profile.jpg", "codePrefix": "CAIO",
        "lang": "pt",  # Caio é brasileiro: app em português, com o mesmo plano do John
        "storageKey": "jd_my_training_caio_menegao_v1",
        "deliverAllOn": "2026-12-10",  # entrega todas as medalhas acumuladas neste dia
    },
}

ROOT_PHOTO = "./assets/569FEEA4-0FBF-4EDF-BADD-3FD5338B8540.jpeg"

# Backup automático (Firebase). Esta configuração é pública por natureza:
# identifica o projeto, não dá acesso sozinha. A proteção está nas regras do Firestore.
_fb = ROOT / "tools" / "firebase-config.json"
FIREBASE = json.loads(_fb.read_text()) if _fb.exists() else None

# Textos fixos da página (português -> inglês)
HTML_EN = [
    ('<html lang="pt-BR">', '<html lang="en">'),
    ('aria-label="Começar o treino"', 'aria-label="Start workout"'),
    ('Bem-vindo de volta, <span>John</span>', 'Welcome back, <span>{first}</span>'),
    ('BORA TREINAR <b>→</b>', 'LET’S TRAIN <b>→</b>'),
    ('aria-label="Meu perfil e evolução"', 'aria-label="My profile and progress"'),
    ('aria-label="Dias de treino"', 'aria-label="Training days"'),
    ('ANOTAÇÕES DO TREINO', 'WORKOUT NOTES'),
    ('placeholder="Energia, observações, evolução..."', 'placeholder="Energy, notes, progress..."'),
    ('Marcar dia como concluído', 'Mark day as complete'),
    ('Limpar marcações do dia', 'Clear day’s marks'),
    ('<h2>Minha evolução</h2>', '<h2>My progress</h2>'),
    ('PESO ATUAL', 'CURRENT WEIGHT'),
    ('ATUALIZAR PESO', 'UPDATE WEIGHT'),
    ('PESO (KG)', 'WEIGHT (KG)'),
    ('>DATA<', '>DATE<'),
    ('Salvar peso', 'Save weight'),
    ('<span class="label spaced">ALTURA</span>', '<span class="label spaced">HEIGHT</span>'),
    ('ALTURA (CM)', 'HEIGHT (CM)'),
    ('placeholder="Ex.: 175"', 'placeholder="e.g. 175"'),
    ('Salvar altura', 'Save height'),
    ('HISTÓRICO DE PESO', 'WEIGHT HISTORY'),
    ('FOTOS DE EVOLUÇÃO', 'PROGRESS PHOTOS'),
    ('Frente, lado e costas. As fotos ficam salvas neste aparelho.', 'Front, side and back. Photos are saved on this device.'),
    ('<span>+</span>FRENTE<', '<span>+</span>FRONT<'),
    ('<span>+</span>LADO<', '<span>+</span>SIDE<'),
    ('<span>+</span>COSTAS<', '<span>+</span>BACK<'),
    ('MAPA MUSCULAR · TREINO SEMANAL', 'MUSCLE MAP · WEEKLY PLAN'),
    ('<h2>Seu histórico</h2>', '<h2>Your history</h2>'),
    ('BACKUP NA NUVEM', 'CLOUD BACKUP'),
    ('Salva seus treinos automaticamente num repositório <b>privado</b> do seu GitHub. Configure uma vez e pronto.',
     'Saves your workouts automatically to a <b>private</b> repository on your GitHub. Set it up once and you’re done.'),
    ('>REPOSITÓRIO<', '>REPOSITORY<'),
    ('placeholder="usuario/my-training-dados"', 'placeholder="user/my-training-data"'),
    ('CHAVE DE ACESSO', 'ACCESS KEY'),
    ('Ativar backup automático', 'Turn on automatic backup'),
    ('Salvando em <b id="cloudRepoName"></b> sempre que você registra algo.', 'Saving to <b id="cloudRepoName"></b> every time you log something.'),
    ('Salvar agora', 'Save now'),
    ('Restaurar da nuvem', 'Restore from cloud'),
    ('Desligar neste iPhone', 'Turn off on this iPhone'),
    ('Seus registros ficam salvos neste aparelho. Limpar os dados do Safari ou trocar de iPhone pode apagá-los, então exporte um backup de vez em quando.',
     'Your records are saved on this device. Clearing Safari data or switching iPhones can erase them, so export a backup now and then.'),
    ('Exportar backup', 'Export backup'),
    ('Importar backup', 'Import backup'),
    ('aria-label="Fechar"', 'aria-label="Close"'),
    ('aria-label="Exercício anterior"', 'aria-label="Previous exercise"'),
    ('aria-label="Próximo exercício"', 'aria-label="Next exercise"'),
    ('aria-label="Reiniciar cronômetro"', 'aria-label="Reset timer"'),
    ('aria-label="Iniciar descanso"', 'aria-label="Start rest"'),
    ('aria-label="Escolher estação"', 'aria-label="Choose station"'),
    ('aria-label="Estação anterior"', 'aria-label="Previous station"'),
    ('aria-label="Tocar rádio"', 'aria-label="Play radio"'),
    ('aria-label="Próxima estação"', 'aria-label="Next station"'),
    ('aria-label="Lista de estações"', 'aria-label="Station list"'),
    ('aria-label="Menu principal"', 'aria-label="Main menu"'),
    ('MY RADIO · ESTAÇÕES', 'MY RADIO · STATIONS'),
]

SW = (Path(__file__).parent / "sw_template.js").read_text(encoding="utf-8")


def read_existing_plan(folder):
    """Treinos e fotos dos exercícios do amigo: do config.js, ou do app antigo na primeira vez."""
    cfg = folder / "config.js"
    if cfg.exists():
        txt = cfg.read_text(encoding="utf-8")
        data = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
        return data["workouts"], data["images"]
    old = (folder / "index.html").read_text(encoding="utf-8")
    workouts = json.loads(re.search(r"const WORKOUTS\s*=\s*(\[.*?\]);", old, re.S).group(1))
    images = json.loads(re.search(r"APPROVED_EXERCISE_IMAGE_FILES\s*=\s*Object\.freeze\((\{.*?\})\)", old, re.S).group(1))
    return workouts, images


def root_plan():
    txt = (ROOT / "config.js").read_text(encoding="utf-8")
    data = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    return data["workouts"], data["images"]


def build(slug, f):
    folder = ROOT / slug
    lang = f.get("lang", "en")
    workouts, images = root_plan() if lang == "pt" else read_existing_plan(folder)
    cfg = {
        "lang": lang, "slug": slug, "name": f["name"], "firstName": f["firstName"], "codePrefix": f["codePrefix"],
        "firebase": FIREBASE,
        "storageKey": f["storageKey"], "cloudKey": f["storageKey"] + "_cloud",
        "backupFile": f"backup-{slug}.json", "backupName": f"my-training-{slug}-backup",
        "defaultRepo": "", "assets": "../assets/", "defaultWeight": None, "defaultHeight": None,
        "images": images, "workouts": workouts,
    }
    if f.get("deliverAllOn"): cfg["deliverAllOn"] = f["deliverAllOn"]
    cfg["goArt"] = True  # fim do descanso: GO dourado + áudio "Go!" (10/12)
    (folder / "config.js").write_text(
        f"/* My Training — {f['name']} (language, name, workouts and exercise photos) */\n"
        f"window.APP_CONFIG = {json.dumps(cfg, ensure_ascii=False, indent=1)};\n", encoding="utf-8")

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    if lang == "en":
        for pt, en in HTML_EN:
            assert pt in html, f"Texto não encontrado no index.html: {pt}"
            html = html.replace(pt, en.replace("{first}", f["firstName"]))
    else:
        html = html.replace("Bem-vindo de volta, <span>John</span>", f"Bem-vindo de volta, <span>{f['firstName']}</span>")
    html = html.replace(ROOT_PHOTO, f["photo"])
    html = html.replace("<title>John Dantas — My Training</title>", f"<title>{f['name']} — My Training</title>")
    html = html.replace('href="./assets/', 'href="../assets/')
    assert "John Dantas" not in html and "569FEEA4" not in html
    (folder / "index.html").write_text(html, encoding="utf-8")

    css = (ROOT / "app.css").read_text(encoding="utf-8").replace("url(./assets/", "url(../assets/")
    (folder / "app.css").write_text(css, encoding="utf-8")
    (folder / "app.js").write_text((ROOT / "app.js").read_text(encoding="utf-8"), encoding="utf-8")
    (folder / "sw.js").write_text(SW.replace("{name}", f["name"]), encoding="utf-8")
    (folder / "manifest.webmanifest").write_text(json.dumps({
        "name": f"{f['name']} — My Training", "short_name": "My Training", "start_url": "./", "scope": "./",
        "display": "standalone", "background_color": "#0c0907", "theme_color": "#0c0907", "lang": "pt-BR" if lang == "pt" else "en",
        "icons": [{"src": f["photo"], "sizes": "512x512"}],
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    old_progress = folder / "progress.js"
    if old_progress.exists():
        old_progress.unlink()
    print("ok:", slug)


if __name__ == "__main__":
    for slug, f in FRIENDS.items():
        build(slug, f)
