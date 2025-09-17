import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';

interface Disease {
  name: string;
  description: string;
  confidence: number;
  matchedSymptoms?: string[];
}

interface SelectedSymptom {
  id: string;
  severity: 'mild' | 'moderate' | 'severe';
}

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './results.component.html',
  styleUrl: './results.component.css'
})
export class ResultsComponent implements OnInit {
  results: Disease[] = [];
  selectedSymptoms: SelectedSymptom[] = [];

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    this.results = navigation?.extras?.state?.['data'] || [];
    this.selectedSymptoms = navigation?.extras?.state?.['selectedSymptoms'] || [];
    this.adjustConfidenceBySeverity();
  }

  ngOnInit(): void {
    if (!this.results || this.results.length === 0) {
      // If no results, redirect to symptoms page after a short delay
      setTimeout(() => {
        this.router.navigate(['/symptoms']);
      }, 3000);
    }
  }

  goBack(): void {
    this.router.navigate(['/symptoms']);
  }

  newAnalysis(): void {
    this.router.navigate(['/']);
  }

  getConfidenceColorClass(confidence: number): string {
    if (confidence > 75) {
      return 'text-green-600';
    } else if (confidence > 50) {
      return 'text-yellow-600';
    } else {
      return 'text-red-600';
    }
  }

  getConfidenceIconClass(confidence: number): string {
    if (confidence > 75) {
      return 'bg-green-500';
    } else if (confidence > 50) {
      return 'bg-yellow-500';
    } else {
      return 'bg-red-500';
    }
  }

  getSymptomName(symptomId: string): string {
    // Map symptom IDs to readable names
    const symptomMap: { [key: string]: string } = {
      'runny_nose': 'Runny Nose',
      'sneezing': 'Sneezing',
      'sore_throat': 'Sore Throat',
      'cough': 'Cough',
      'fever': 'Fever',
      'body_aches': 'Body Aches',
      'fatigue': 'Fatigue',
      'itchy_eyes': 'Itchy Eyes',
      'rash': 'Rash',
      'loss_of_taste_or_smell': 'Loss of Taste/Smell',
      'shortness_of_breath': 'Shortness of Breath'
    };
    
    return symptomMap[symptomId] || symptomId.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  // Legacy method for backward compatibility
  getConfidenceColor(confidence: number): string {
    if (confidence > 75) {
      return 'bg-green-500';
    } else if (confidence > 50) {
      return 'bg-yellow-500';
    } else {
      return 'bg-red-500';
    }
  }

  get highConfidence(): boolean {
    return this.results.some(r => r.confidence > 80);
  }

  downloadPDF(): void {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Pathoscan Analysis Results', 10, 15);
    doc.setFontSize(12);
    let y = 30;
    this.results.forEach((result, idx) => {
      doc.text(`${idx + 1}. ${result.name} (${result.confidence}%)`, 10, y);
      y += 7;
      doc.text(`Description: ${result.description}`, 10, y);
      y += 7;
      if (result.matchedSymptoms && result.matchedSymptoms.length > 0) {
        doc.text(`Matched Symptoms: ${result.matchedSymptoms.map(s => this.getSymptomName(s)).join(', ')}`, 10, y);
        y += 7;
      }
      y += 3;
      if (y > 270) { doc.addPage(); y = 15; }
    });
    doc.save('Pathoscan.pdf');
  }

  adjustConfidenceBySeverity(): void {
    if (!this.selectedSymptoms || this.selectedSymptoms.length === 0) return;
    this.results.forEach(result => {
      if (!result.matchedSymptoms) return;
      let adjustment = 0;
      result.matchedSymptoms.forEach(symptomId => {
        const found = this.selectedSymptoms.find(s => s.id === symptomId);
        if (found) {
          if (found.severity === 'severe') adjustment += 20;
          else if (found.severity === 'mild') adjustment -= 10;
        }
      });
      result.confidence = Math.min(100, Math.max(0, result.confidence + adjustment));
    });
  }

  openDiseaseDetails(disease: Disease): void {
    // TODO: Open modal or navigate to details page
    console.log('Open details for:', disease);
  }

  getSymptomSeverity(symptomId: string): string | null {
    const found = this.selectedSymptoms.find(s => s.id === symptomId);
    return found ? found.severity : null;
  }
} 