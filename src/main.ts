// PŮVODNÍ POLE
const names = ['jana', 'pavel', 'eva', 'jitka', 'radek', 'zuzka', 'ondra']
console.log('púvodní pole: ', names)

//-----------------------------------------------------//
// Všechny následující operace proveďte jako immutable //
//-----------------------------------------------------//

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
