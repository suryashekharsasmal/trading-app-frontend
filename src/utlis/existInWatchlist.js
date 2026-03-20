// export const existInWatchlist=(items,coin)=>{
//     for(let item of items){
//         if(item?.id===coin.id)return true;
//     }
//     return false;
// }


export const existInWatchlist = (items, coin) => {
  if (!items || !Array.isArray(items) || !coin?.id) {
    return false;
  }
  return items.some(item => item?.id === coin.id);
};