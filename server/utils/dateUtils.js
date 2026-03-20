function toISODateOnly(d) {
  const date = d instanceof Date ? d : new Date(d)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function getDayRange(dateLike = new Date()) {
  const start = toISODateOnly(dateLike)
  const end = new Date(start)
  end.setDate(end.getDate() + 1)
  return { start, end }
}

module.exports = { toISODateOnly, getDayRange }

