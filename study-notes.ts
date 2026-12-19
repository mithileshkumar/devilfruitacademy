import {Component,Input} from '@angular/core'
import notes from './content/study-notes.json'
@Component({
 selector:'study-notes',
 templateUrl:'study-notes.html',
 styleUrl:'study-notes.css'
})
export class StudyNotes{
 @Input() pages:string[]=[]
 @Input() review=false
 sections:typeof notes=[]
 readings=true
 ngOnChanges(){
  this.sections=notes.filter(section=>section.pages.some(page=>this.pages.includes(page)))
 }
}
