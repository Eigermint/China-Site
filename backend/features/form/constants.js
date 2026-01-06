const v = require("./application");
const types = ["обувь", "одежда", "остальное"];

const koefShoes = {
  320: (value) => value <= 100,
  3.1: (value) => value > 100 && value <= 110,
  3.0: (value) => value > 110 && value <= 120,
  2.9: (value) => value > 120 && value <= 130,
  2.8: (value) => value > 130 && value <= 140,
  2.7: (value) => value > 140 && value <= 150,
  2.6: (value) => value > 150 && value <= 160,
  2.5: (value) => value > 160 && value <= 170,
  2.4: (value) => value > 170 && value <= 180,
  2.3: (value) => value > 180 && value <= 190,
  2.2: (value) => value > 190 && value <= 200,
  2.1: (value) => value > 200,
};

const koefOther = {
  270: (value) => value >= 10 && value <= 100,
  2.6: (value) => value > 100 && value <= 110,
  2.5: (value) => value > 110 && value <= 120,
  2.4: (value) => value > 120 && value <= 130,
  2.3: (value) => value > 130 && value <= 140,
  2.2: (value) => value > 140 && value <= 150,
  2.1: (value) => value > 150 && value <= 160,
  2.0: (value) => value > 160 && value <= 170,
  1.9: (value) => value > 170 && value <= 180,
  1.8: (value) => value > 180 && value <= 190,
  1.7: (value) => value > 190 && value <= 200,
  1.6: (value) => value > 200 && value <= 250,
  1.5: (value) => value > 250 && value <= 300,
  1.4: (value) => value > 300 && value <= 350,
  1.3: (value) => value > 350 && value <= 400,
  1.2: (value) => value > 400 && value <= 500,
  1.1: (value) => value > 500 && value <= 1000,
  1.0: (value) => value > 1000,
};

const koefClothes = {
  370: (value) => value <= 100,
  3.7: (value) => value > 100 && value <= 120,
  3.6: (value) => value > 120 && value <= 140,
  3.5: (value) => value > 140 && value <= 150,
  3.4: (value) => value > 150 && value <= 160,
  3.3: (value) => value > 160 && value <= 170,
  3.2: (value) => value > 170 && value <= 180,
  3.1: (value) => value > 180 && value <= 200,
  3.0: (value) => value > 200 && value <= 250,
  2.9: (value) => value > 250 && value <= 300,
  2.8: (value) => value > 300 && value <= 350,
  2.7: (value) => value > 350 && value <= 400,
  2.6: (value) => value > 400,
};

module.exports = { koefShoes, koefClothes, koefOther, types };
