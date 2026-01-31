export function formatMoney(amountCents){
   amountCents = Math.abs(amountCents);
   return `$${((amountCents / 100.00).toFixed(2))}`;
}