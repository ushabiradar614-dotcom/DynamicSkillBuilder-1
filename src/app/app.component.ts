import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ArrayLengthValidator } from './validators/minLengthArray';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'DynamicSkillBuilder-1';
      skillForm !: FormGroup;
           

  ngOnInit(): void {
    this.createForm();
    this.addSkills();
  }

  createForm() {
    this.skillForm = new FormGroup({
      skills: new FormArray([], ArrayLengthValidator.minArrayLength(1))
    })
  }

  get f(){
    return this.skillForm.controls;
  }

  get skillsArr() {
    return this.f['skills'] as FormArray
  }

  addSkills() {
    if (this.skillForm.invalid) {
      return this.skillForm.markAllAsTouched()
    }
    let skillsFormGroup = new FormGroup({
      skillName: new FormControl(null, [Validators.required, Validators.minLength(2), Validators.maxLength(40)]),
      proficiency: new FormControl(null, Validators.required),
      yearsExp: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(50)]),
    })
    this.skillsArr.push(skillsFormGroup);
  }

  removeSkill(i: number) {
    this.skillsArr.removeAt(i);
  }
}