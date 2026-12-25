// Die Nummer steht nicht im HTML, damit Adresssammler sie nicht einfach auslesen.
const teile = ['0173', '1926', '933'];

document.querySelectorAll('[data-telefon]').forEach((link) => {
  link.href = `tel:${teile.join('')}`;
  link.textContent = `${teile[0]} / ${teile[1]} ${teile[2]}`;
});
