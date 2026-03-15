import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatDividerModule } from '@angular/material/divider';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-about',
  imports: [NgFor,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule,
    MatDividerModule
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
products=  [

    {
      id: 1,
      title: 'बालू (Sand)',
      description: `उच्च गुणवत्ता वाली निर्माण रेत जो मजबूत नींव और प्लास्टर के लिए उपयुक्त है।
      यह रेत निर्माण कार्य में मजबूती और स्थायित्व प्रदान करती है। घर, बिल्डिंग और
      अन्य निर्माण कार्यों के लिए यह सबसे महत्वपूर्ण सामग्री में से एक है।`,
      image: 'assets/sand.jpg'
    },

    {
      id: 2,
      title: 'गिट्टी (Aggregate)',
      description: `मजबूत स्टोन एग्रीगेट RCC और सड़क निर्माण के लिए उपयोग किया जाता है।
      यह कंक्रीट को मजबूती देता है और बड़े निर्माण कार्यों में आवश्यक सामग्री है।
      उच्च गुणवत्ता की गिट्टी से निर्माण कार्य लंबे समय तक टिकाऊ रहता है।`,
      image: 'assets/gitti.jpg'
    },

    {
      id: 3,
      title: 'सरिया (Steel)',
      description: `उच्च गुणवत्ता वाला सरिया जो भवन निर्माण में मजबूती प्रदान करता है।
      RCC संरचना में सरिया का उपयोग भवन को मजबूत और सुरक्षित बनाता है।
      यह निर्माण उद्योग में सबसे महत्वपूर्ण सामग्री में से एक है।`,
      image: 'assets/saria.jpg'
    },

    {
      id: 4,
      title: 'सीमेंट (Cement)',
      description: `हर प्रकार के निर्माण के लिए भरोसेमंद और मजबूत सीमेंट।
      यह भवन की मजबूती और टिकाऊपन सुनिश्चित करता है।
      घर, पुल और बड़े निर्माण प्रोजेक्ट में इसका व्यापक उपयोग किया जाता है।`,
      image: 'assets/cement.jpg'
    }

  ];
}
