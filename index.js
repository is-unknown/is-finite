const includes = require("array-includes")
const values = require("object.values")
const map = require("map-values")

const isNumber = require("@is-(unknown)/is-number")
const isNaN = require("@is-(unknown)/is-nan")
let { call } = require("basic-functions")
const infinitiesArray = values(map(require("infinities"), call))
var not = require("es-logical-not-operator")
var and = require("es-logical-and-operator")

module.exports = function isFinite(value) {
  return and(
    isNumber(value),
    and(
      not(includes(infinitiesArray, value)),
      not(isNaN(value))
    )
  )
}