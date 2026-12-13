/* ===== DATA ===== */
const VERSION='1.0.0';
const EV={title:'SING IT!',sub:'CHRISTIAN EDITION',tag:'THINK. RUN. SING.',theme:'THE SOUND OF SALVATION',
  date:'DECEMBER 19, 2026',dateLong:'SATURDAY, DECEMBER 19, 2026',event:'2026 CHRISTIAN CHRISTMAS THANKSGIVING'};
const TARGET=10;
const TEAM_COL=['#22d3ee','#fbbf24','#34d399','#a78bfa'];
const TEAM_SYM=['circle','triangle','square','diamond'];
const RAW='JESUS E|PANGINOON T|GRACE E|SALAMAT T|LOVE E|PUSO T|FAITH E|GLORY E|DIYOS T|PAG-IBIG T|PRAISE E|HESUS T|HOLY E|DAKILA T|BUHAY T|HEAVEN E|LORD E|BANAL T|CROSS E|PAPURI T|BLOOD E|AMA T|POWER E|NAME E|PAG-ASA T|LANGIT T|KING E|TAPAT T|VICTORY E|LIWANAG T|JOY E|LAKAS T|AWIT T|PEACE E|LIGHT E|DAAN T|HEART E|KAMAY T|FOREVER E|HIMALA T|SPIRIT E|HALLELUJAH E|SAMBAHIN T|KABUTIHAN T|SAVIOR E|KALIGTASAN T|MERCY E|KAILANMAN T|HOPE E|MAHAL T|WORSHIP E|AWA T|BLESSING E|GALAK T|LIFE E|ROCK E|LUWALHATI T|TINIG T|TRUST E|MAGPAKAILANMAN T';
const WORDS=RAW.split('|').map((s,i)=>{const [w,l]=s.split(' ');return {id:'W'+String(i+1).padStart(2,'0'),n:i+1,text:w,lang:l==='E'?'English':'Tagalog'}});
const DEMO_WORD='SONG'; // intro only - never part of the scored bank
const norm=s=>String(s||'').toUpperCase().replace(/[^A-ZÀ-ɏ0-9]/g,'');

/* Exact approved narration script, one clip per paragraph (clip 14 joins the last two lines). */
const NARR=[
 {id:'n01',dur:3.004,text:'Sing It! Christian Edition!'},
 {id:'n02',dur:6.531,text:'Four groups. Ten players in each group. Form a single-file line behind your designated starting mark.'},
 {id:'n03',dur:4.284,text:'Only the player at the front of each line may participate in each round.'},
 {id:'n04',dur:5.799,text:'A word will appear on the screen. Think of a Christian song that contains that exact word.'},
 {id:'n05',dur:3.161,text:'Once you know a song, run to the game master.'},
 {id:'n06',dur:7.393,text:'The first player to reach the game master gets the first chance to sing. Sing the part of the song that contains the word on the screen.'},
 {id:'n07',dur:3.004,text:'A correct answer earns one point for your group.'},
 {id:'n08',dur:3.866,text:'If the answer is incorrect, the other active players may try.'},
 {id:'n09',dur:7.889,text:'After every round, all four front players must move to the back of their respective lines, whether they answered or not.'},
 {id:'n10',dur:6.609,text:'The next players step forward. Remember, teammates waiting in line may not give answers or clues.'},
 {id:'n11',dur:8.516,text:'Do not change the lyrics or repeat a song that has already been used. Keep your lanes clear, and do not push or block other players.'},
 {id:'n12',dur:3.318,text:'The first group to reach ten points wins this game!'},
 {id:'n13',dur:1.881,text:'Get your voices ready!'},
 {id:'n14',dur:5.878,text:'Think. Run. Sing! Let the challenge begin!'}
];
/* Default start time (seconds on the intro timeline) of each narration clip. */
const START0=[1.4,5.2,12.4,17.4,24.0,27.9,36.0,39.7,44.4,53.1,60.4,69.6,73.5,76.0];
const BEATS=[ // A..M : first clip index, label, key text
 {k:'A',c:0},{k:'B',c:1},{k:'C',c:2},{k:'D',c:3},{k:'E',c:4},{k:'F',c:5},{k:'G',c:6},{k:'H',c:7},{k:'I',c:8},{k:'J',c:9},{k:'K',c:10},{k:'L',c:11},{k:'M',c:13}];
const INTRO_TAIL=1.6; // hold after last clip
