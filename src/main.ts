//-----------------------------------------------------//
// Všechny následující operace proveďte jako immutable //
//-----------------------------------------------------//

// 1. SPREADY POLÍ //

// Původní pole:
const names = ['jana', 'pavel', 'eva', 'jitka', 'radek', 'zuzka', 'ondra']
console.log('púvodní pole: ', names)

// Přidejte na konec pole hodnotu 'hanka'.
const names2 = [...names, 'hanka']
console.log('nakonec přidána hanka: ', names2)

// Přidejte na začátek pole hodnotu 'romana'.
const names3 = ['romana', ...names]
console.log('na začátek přidána romana: ', names3)

// Vytvořte čistou kopii pole.
const names4 = [...names]
console.log('kopie pole: ', names4)

// Odstraňte poslední prvek pole.
const names5 = [...names].pop()
console.log('odstraněný poslední prvek pole: ', names5)

// Odstraňte z pole hodnotu na třetím indexu.
const names6 = [...names].splice(3, 1)
console.log('odstraněna hodnota na třetím indexu (jitka) ', names6)

// ----------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------

// 2. SPREADY OBJEKTŮ //

// Původní objekt:
const ticket = { from: 'Praha', to: 'Lisabon', currency: 'EUR', price: 115 }
console.log('púvodní objekt: ', ticket)

// Přidejte do objektu vlastnot duration s hodnotu 2h.
const ticket2 = {...ticket, duration: '2h'}
console.log('přidána vlastnost duration s hodnotou 2h', ticket2)

// Změňte vlastnost price na hodnotu 130.
const ticket3 = {...ticket, price: 130}
console.log('vlastnost price změněna na 130', ticket3)
