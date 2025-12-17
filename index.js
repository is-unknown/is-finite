const includes = require("array-includes")
const values = require("object.values")
const map = require("map-values")

const isNumber = require("@is-(unknown)/is-number")
const isNaN = require("@is-(unknown)/is-nan")
const infinitiesArray = values(map(require("infinities"), v => v()))

module.exports = function isFinite(value) {
  return isNumber(value) && !includes(infinitiesArray, value) && !isNaN(value)
}