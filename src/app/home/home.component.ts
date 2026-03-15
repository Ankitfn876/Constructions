import { Component ,OnInit, OnDestroy} from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-home',
  imports: [CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MatDividerModule,RouterOutlet,RouterLink,],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {

   currentIndex = 0;
  interval: any;

  products = [
  {
    title: 'बालू (Sand)',
    icon: 'landscape',
    desc: 'उच्च गुणवत्ता वाली निर्माण रेत जो मजबूत नींव और प्लास्टर के लिए उपयुक्त है।',
    color: '#ff9800'
  },
  {
    title: 'गिट्टी (Aggregate)',
    icon: 'terrain',
    desc: 'मजबूत स्टोन एग्रीगेट RCC और सड़क निर्माण के लिए।',
    color: '#4caf50'
  },
  {
    title: 'सरिया',
    icon: 'waves',
    desc: 'फिनिशिंग और प्लास्टर के लिए बेहतरीन क्वालिटी सरिया।',
    color: '#3f51b5'
  },
  {
    title: 'सीमेंट',
    icon: 'business',
    desc: 'हर निर्माण के लिए भरोसेमंद और मजबूत सीमेंट।',
    color: '#e91e63'
  }
];
  // Add this inside HomeComponent class

 reviews = [
    {
      name: 'राम शर्मा',
      message: 'बालू और गिट्टी की गुणवत्ता बेहतरीन है। समय पर डिलीवरी मिलती है।',
      stars: [1,1,1,1,1]
    },
    {
      name: 'सीमा वर्मा',
      message: 'सर्विस बहुत भरोसेमंद है और कीमत भी उचित है।',
      stars: [1,1,1,1]
    },
    {
      name: 'अजय कुमार',
      message: 'मैं पिछले 2 साल से यहाँ से सामग्री ले रहा हूँ। पूरी तरह संतुष्ट हूँ।',
      stars: [1,1,1,1,1]
    },
    {
      name: 'प्रिया सिंह',
      message: 'कस्टमर सपोर्ट बहुत अच्छा है और क्वालिटी शानदार है।',
      stars: [1,1,1,1]
    }
  ];

   ngOnInit() {
    this.startAutoSlide();
  }

  startAutoSlide() {
    this.interval = setInterval(() => {
      this.currentIndex =
        (this.currentIndex + 1) % this.reviews.length;
    }, 4000);
  }
  goToSlide(index: number) {
    this.currentIndex = index;
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

}
