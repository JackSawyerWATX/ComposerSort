const composers = [
  { name: "Johann Sebastian Bach", birthYear: 1685, deathYear: 1750, rating: 1 },
  { name: "Wolfgang Amadeus Mozart", birthYear: 1756, deathYear: 1791, rating: 2 },
  { name: "Ludwig van Beethoven", birthYear: 1770, deathYear: 1827, rating: 3 },
  { name: "Franz Schubert", birthYear: 1797, deathYear: 1828, rating: 4 },
  { name: "Richard Wagner", birthYear: 1813, deathYear: 1883, rating: 5 },
  { name: "Johannes Brahms", birthYear: 1833, deathYear: 1897, rating: 6 },
  { name: "Pyotr Ilyich Tchaikovsky", birthYear: 1840, deathYear: 1893, rating: 7 },
  { name: "Frédéric Chopin", birthYear: 1810, deathYear: 1849, rating: 8 },
  { name: "Joseph Haydn", birthYear: 1732, deathYear: 1809, rating: 9 },
  { name: "Igor Stravinsky", birthYear: 1882, deathYear: 1971, rating: 10 }
];

const formatComposer = (c) => `${c.rating}. ${c.name} (${c.birthYear} - ${c.deathYear})`

const byBirth = [...composers].sort((a, b) => a.birthYear - b.birthYear).map(formatComposer);

const byName = [...composers].sort((a, b) => a.name.localeCompare(b.name)).map(formatComposer);

const byRating = [...composers].sort((a, b) => a.rating - b.rating).map(formatComposer);


console.log("Composers by birth year: ")
console.log(byBirth.join("\n"))

console.log("Composers by name: ")
console.log(byName.join("\n"))

console.log("Composers by rating: ")
console.log(byRating.join("\n"))