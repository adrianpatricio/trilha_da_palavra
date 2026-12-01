var express = require("express");
var router = express.Router();

var leituraController = require("../controllers/leituraController");

// ===== LIVROS E CAPÍTULOS =====

// consultas (GET): livros com capítulos lidos, capítulos de um livro, próxima leitura e progresso
router.get("/livros/:idUsuario", function (req, res) {
    leituraController.listarLivros(req, res);
});

router.get("/capitulos/:idUsuario/:idLivro", function (req, res) {
    leituraController.listarCapitulos(req, res);
});

// ===== PROGRESSO (dashboard) =====

router.get("/proxima/:idUsuario", function (req, res) {
    leituraController.buscarProxima(req, res);
});

router.get("/progresso/:idUsuario", function (req, res) {
    leituraController.buscarProgresso(req, res);
});

// ===== MARCAR E DESMARCAR =====

// gravações: marcar um capítulo, marcar o livro inteiro e desmarcar
router.post("/marcar", function (req, res) {
    leituraController.marcar(req, res);
});

router.post("/marcar-livro", function (req, res) {
    leituraController.marcarLivro(req, res);
});

router.delete("/desmarcar/:idUsuario/:idLivro/:capitulo", function (req, res) {
    leituraController.desmarcar(req, res);
});

module.exports = router;