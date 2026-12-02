const User = require("./User");
const MataPraktikum = require("./MataPraktikum");
const SesiPraktikum = require("./SesiPraktikum");
const LogPraktikum = require("./LogPraktikum");
const AlatBahan = require("./AlatBahan");
const Dokumentasi = require("./Dokumentasi");

// Users dengan Mata Praktikum
User.hasMany(MataPraktikum, {
    foreignKey: "id_user",
    onDelete: "CASCADE"
});

MataPraktikum.belongsTo(User, {
    foreignKey: "id_user"
});

