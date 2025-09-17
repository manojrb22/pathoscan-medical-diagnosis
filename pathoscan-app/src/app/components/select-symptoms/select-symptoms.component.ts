import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Symptom {
  id: string;
  name: string;
}

interface SelectedSymptom {
  id: string;
  severity: 'mild' | 'moderate' | 'severe';
}

@Component({
  selector: 'app-select-symptoms',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule, CommonModule],
  templateUrl: './select-symptoms.component.html',
  styleUrl: './select-symptoms.component.css'
})
export class SelectSymptomsComponent implements OnInit {
  symptoms: Symptom[] = [];
  form: FormGroup;
  private apiUrl = 'http://localhost:5000/api';
  severityOptions: { label: string; value: 'mild' | 'moderate' | 'severe' }[] = [
    { label: 'Mild', value: 'mild' },
    { label: 'Moderate', value: 'moderate' },
    { label: 'Severe', value: 'severe' }
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.form = this.fb.group({
      selectedSymptoms: this.fb.array([], [Validators.required, Validators.minLength(1)])
    });
  }

  ngOnInit(): void {
    this.loadSymptoms();
  }

  loadSymptoms(): void {
    this.http.get<Symptom[]>(`${this.apiUrl}/symptoms`).subscribe({
      next: (data) => {
        this.symptoms = data;
      },
      error: () => {
        this.symptoms = [
          { id: 'fever', name: 'Fever' },
          { id: 'cough', name: 'Cough' },
          { id: 'fatigue', name: 'Fatigue' },
          { id: 'headache', name: 'Headache' },
          { id: 'sore_throat', name: 'Sore Throat' },
          { id: 'runny_nose', name: 'Runny Nose' },
          { id: 'body_aches', name: 'Body Aches' },
          { id: 'shortness_of_breath', name: 'Shortness of Breath' }
        ];
      }
    });
  }

  get selectedSymptoms(): FormArray {
    return this.form.get('selectedSymptoms') as FormArray;
  }

  onCheckboxChange(event: any, symptom: Symptom): void {
    const value = symptom.id;
    const index = this.selectedSymptoms.controls.findIndex(ctrl => ctrl.value.id === value);

    if (event.target.checked && index === -1) {
      this.selectedSymptoms.push(new FormControl({ id: value, severity: 'moderate' }));
    } else if (!event.target.checked && index !== -1) {
      this.selectedSymptoms.removeAt(index);
    }
    this.selectedSymptoms.markAsTouched();
  }

  onSeverityChange(symptomId: string, severity: 'mild' | 'moderate' | 'severe') {
    const index = this.selectedSymptoms.controls.findIndex(ctrl => ctrl.value.id === symptomId);
    if (index !== -1) {
      this.selectedSymptoms.at(index).setValue({ id: symptomId, severity });
    }
  }

  isSymptomSelected(symptomId: string): boolean {
    return this.selectedSymptoms.value.some((s: SelectedSymptom) => s.id === symptomId);
  }

  getSymptomSeverity(symptomId: string): 'mild' | 'moderate' | 'severe' {
    const found = this.selectedSymptoms.value.find((s: SelectedSymptom) => s.id === symptomId);
    return found ? found.severity : 'moderate';
  }

  clearSelection(): void {
    while (this.selectedSymptoms.length !== 0) {
      this.selectedSymptoms.removeAt(0);
    }
  }

  submit(): void {
    if (!this.form.valid) {
      alert('Please select at least one symptom before analyzing.');
      return;
    }
    const selectedSymptoms = this.form.value.selectedSymptoms;
    const submitButton = document.querySelector('button[type="submit"]') as HTMLButtonElement;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.innerHTML = '<div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>';
    }
    this.http.post(`${this.apiUrl}/match`, { symptoms: selectedSymptoms }).subscribe({
      next: (results) => {
        this.router.navigate(['/results'], { state: { data: results, selectedSymptoms } });
      },
      error: (err) => {
        console.error('Error:', err);
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = 'Analyze Symptoms';
        }
        alert('Something went wrong. Please try again.');
      }
    });
  }
}
