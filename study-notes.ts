import {Component,Input} from '@angular/core'
import notes from './content/study-notes.json'
import {kanaReading, romajiReading, withRomaji} from './romaji'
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
 kana(row:string[]){return kanaReading(row)}
 romaji(row:string[]){return romajiReading(row)}
 tip(text:string){return withRomaji(text)}
}
