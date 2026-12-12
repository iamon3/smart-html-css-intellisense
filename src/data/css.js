'use strict';

const CSS_PROPERTIES = [
  'accent-color','align-content','align-items','align-self','animation','animation-delay','animation-direction','animation-duration','animation-fill-mode','animation-iteration-count','animation-name','animation-play-state','animation-timing-function',
  'appearance','aspect-ratio','backdrop-filter','backface-visibility','background','background-attachment','background-clip','background-color','background-image','background-position','background-repeat','background-size',
  'border','border-bottom','border-bottom-color','border-bottom-left-radius','border-bottom-right-radius','border-bottom-style','border-bottom-width','border-collapse','border-color','border-left','border-radius','border-right','border-spacing','border-style','border-top','border-width',
  'bottom','box-shadow','box-sizing','clear','clip-path','color','column-gap','columns','content','cursor','direction','display','filter','flex','flex-basis','flex-direction','flex-flow','flex-grow','flex-shrink','flex-wrap','float',
  'font','font-family','font-size','font-style','font-variant','font-weight','gap','grid','grid-area','grid-auto-columns','grid-auto-flow','grid-auto-rows','grid-column','grid-column-gap','grid-row','grid-row-gap','grid-template','grid-template-areas','grid-template-columns','grid-template-rows',
  'height','justify-content','justify-items','justify-self','left','letter-spacing','line-height','list-style','margin','margin-bottom','margin-left','margin-right','margin-top','max-height','max-width','min-height','min-width','object-fit','object-position','opacity','order','outline','overflow','overflow-x','overflow-y',
  'padding','padding-bottom','padding-left','padding-right','padding-top','perspective','pointer-events','position','right','row-gap','scroll-behavior','text-align','text-decoration','text-indent','text-overflow','text-shadow','text-transform','top','transform','transform-origin','transition','transition-delay','transition-duration','transition-property','transition-timing-function','user-select','vertical-align','visibility','white-space','width','word-break','word-spacing','z-index'
];
const CSS_VALUES = {
  display: ['block','inline','inline-block','flex','inline-flex','grid','inline-grid','flow-root','table','table-cell','none','contents'],
  position: ['static','relative','absolute','fixed','sticky'],
  'flex-direction': ['row','row-reverse','column','column-reverse'], 'flex-wrap': ['nowrap','wrap','wrap-reverse'],
  'justify-content': ['flex-start','flex-end','center','space-between','space-around','space-evenly'],
  'align-items': ['stretch','flex-start','flex-end','center','baseline','start','end'],
  'align-content': ['stretch','flex-start','flex-end','center','space-between','space-around','space-evenly'],
  'align-self': ['auto','stretch','flex-start','flex-end','center','baseline'],
  'text-align': ['start','end','left','right','center','justify'],
  'font-weight': ['normal','bold','bolder','lighter','100','200','300','400','500','600','700','800','900'],
  'font-style': ['normal','italic','oblique'], 'box-sizing': ['content-box','border-box'],
  overflow: ['visible','hidden','clip','scroll','auto'], 'overflow-x': ['visible','hidden','clip','scroll','auto'], 'overflow-y': ['visible','hidden','clip','scroll','auto'],
  'object-fit': ['fill','contain','cover','none','scale-down'], 'white-space': ['normal','nowrap','pre','pre-wrap','pre-line','break-spaces'],
  visibility: ['visible','hidden','collapse'], cursor: ['auto','default','pointer','wait','text','move','not-allowed','grab','grabbing'],
  'background-repeat': ['repeat','no-repeat','repeat-x','repeat-y','space','round'], 'background-size': ['auto','cover','contain'],
  'border-style': ['none','solid','dashed','dotted','double','groove','ridge','inset','outset'],
  'animation-fill-mode': ['none','forwards','backwards','both'], 'transition-timing-function': ['ease','linear','ease-in','ease-out','ease-in-out'],
  'grid-auto-flow': ['row','column','dense','row dense','column dense'], 'text-transform': ['none','capitalize','uppercase','lowercase'],
  'text-decoration': ['none','underline','overline','line-through'], 'pointer-events': ['auto','none'],
  'list-style': ['none','disc','circle','square','decimal','lower-alpha','upper-roman'], 'border-collapse': ['collapse','separate'],
  'scroll-behavior': ['auto','smooth'], 'user-select': ['auto','none','text','all'],
  flex: ['0','1','auto','none','initial','1 1 auto','1 0 auto'], 'flex-grow': ['0','1'], 'flex-shrink': ['0','1'],
  'grid-template-columns': ['none','1fr','repeat(2, 1fr)','repeat(3, 1fr)','repeat(auto-fit, minmax(200px, 1fr))'],
  'grid-template-rows': ['none','auto','1fr','repeat(2, auto)'], 'background-attachment': ['scroll','fixed','local'],
  'background-position': ['center','top','bottom','left','right','center center'], 'border-radius': ['0','4px','8px','50%'],
  'font-size': ['xx-small','x-small','small','medium','large','x-large','xx-large','1rem','1.25rem','2rem'],
  'line-height': ['normal','1','1.5','2'], 'opacity': ['0','0.25','0.5','0.75','1'],
  'animation-iteration-count': ['1','2','3','infinite'], 'animation-duration': ['0s','0.2s','0.5s','1s'],
  'transition-duration': ['0s','0.2s','0.3s','0.5s','1s'], 'float': ['none','left','right','inline-start','inline-end'],
  clear: ['none','left','right','both','inline-start','inline-end'], 'direction': ['ltr','rtl'],
  'animation-direction': ['normal','reverse','alternate','alternate-reverse'], 'animation-play-state': ['running','paused']
};
const PSEUDO_CLASSES = ['active','checked','disabled','empty','enabled','first-child','first-of-type','focus','focus-visible','focus-within','hover','invalid','last-child','last-of-type','not()','nth-child()','nth-of-type()','required','root','valid'];
const PSEUDO_ELEMENTS = ['after','before','first-letter','first-line','marker','placeholder','selection','backdrop'];

module.exports = { CSS_PROPERTIES, CSS_VALUES, PSEUDO_CLASSES, PSEUDO_ELEMENTS };
