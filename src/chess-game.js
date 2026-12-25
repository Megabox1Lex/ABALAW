import {Chess} from 'chess.js';
export const newChessGame=()=>new Chess();
export const files='abcdefgh';
export const PIECE_NAMES={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
export const PIECE_ICONS={p:'♟',n:'♞',b:'♝',r:'♜',q:'♛',k:'♚'};
export function chessSnapshot(game,selected=null){
 const turn=game.turn(),history=game.history({verbose:true}),last=history.at(-1);
 let status=turn==='w'?'White to move':'Black to move';
 if(game.isCheckmate())status=(turn==='w'?'Black':'White')+' wins by checkmate';
 else if(game.isStalemate())status='Draw — stalemate';
 else if(game.isDraw())status='Draw — game over';
 else if(game.isCheck())status+=' — check!';
 const legal=selected&&!game.isGameOver()?[...new Set(game.moves({square:selected,verbose:true}).map(m=>m.to))]:[];
 const squares=game.board().flatMap((row,r)=>row.map((piece,c)=>({square:files[c]+(8-r),r,c,piece:piece?{type:piece.type,color:piece.color}:null})));
 return {turn,status,selected,legal,squares,history:history.map(m=>m.san),last:last?[last.from,last.to]:[],over:game.isGameOver()};
}
export function selectChessSquare(game,selected,square,promotion='q'){
 if(!/^[a-h][1-8]$/.test(square)||game.isGameOver())return selected;
 if(selected===square)return null;
 const p=game.get(square);
 if(p?.color===game.turn())return square;
 if(!selected)return null;
 const moves=game.moves({square:selected,verbose:true}).filter(m=>m.to===square);
 if(!moves.length)return selected;
 const promoting=moves.some(m=>m.promotion);
 try{game.move({from:selected,to:square,...(promoting?{promotion:['q','r','b','n'].includes(promotion)?promotion:'q'}:{})});return null}catch{return selected}
}
