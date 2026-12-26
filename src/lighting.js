// Virtual room lighting uses Manila local time; late-night Auto switches main illumination off.
export function resolveRoomLight(mode,hour){
 if(mode!=='auto')return ['day','evening','night','off'].includes(mode)?mode:'night';
 return hour<6||hour>=23?'off':hour>=19?'night':hour>=17?'evening':'day';
}
