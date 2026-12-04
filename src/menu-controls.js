import {adjustValue,nextFocus,padIntent} from './interface.js';

// Navigate a visible menu with the same input intent used by the gamepad UI.
export function handleMenuPad({document,mode,edge,axes,previousAxes,onBack,onActivate}){
 const intent=padIntent(edge,axes,previousAxes);
 if(intent.back){onBack();return intent.next;}
 const controls=[...document.getElementById(mode).querySelectorAll('button:not(:disabled),select:not(:disabled),input:not(:disabled)')]
  .filter(element=>!element.closest('[hidden]'));
 if(!controls.length)return intent.next;
 const index=controls.indexOf(document.activeElement),active=controls[index];
 if(intent.vertical){controls[nextFocus(controls.length,index,intent.vertical)].focus();return intent.next;}
 if(intent.horizontal&&active?.tagName==='SELECT'){
  active.selectedIndex=adjustValue('select',active.selectedIndex,intent.horizontal,{count:active.options.length});
  active.dispatchEvent(new Event('change',{bubbles:true}));
  return intent.next;
 }
 if(intent.horizontal&&active?.type==='range'){
  active.value=adjustValue('range',Number(active.value),intent.horizontal,{min:Number(active.min),max:Number(active.max),step:active.id==='deadzone'?1:5});
  active.dispatchEvent(new Event('input',{bubbles:true}));
  return intent.next;
 }
 if(intent.horizontal){controls[nextFocus(controls.length,index,intent.horizontal)].focus();return intent.next;}
 if(intent.activate){onActivate();if(active?.tagName!=='SELECT'&&active?.type!=='range')(active||controls[0]).click();}
 return intent.next;
}
