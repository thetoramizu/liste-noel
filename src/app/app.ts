import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Gift {
  id: number;
  name: string;
  image: string;
  link: string;
  price?: string;
  reserved: boolean;
}

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('listeNoel');

  gifts: Gift[] = [
    {
      id: 1,
      name: 'Casque Audio Sans Fil',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80',
      link: 'https://example.com',
      price: '89 €',
      reserved: false
    },
    {
      id: 2,
      name: 'Livre de Cuisine du Monde',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80',
      link: 'https://example.com',
      price: '25 €',
      reserved: true
    },
    {
      id: 3,
      name: 'Plante d\'intérieur & Cache-pot',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=80',
      link: 'https://example.com',
      price: '35 €',
      reserved: false
    },
    {
       id: 4,
      name: 'Murdoku© l\'original (version française)',
      image: 'https://static.fnac-static.com/multimedia/PE/Images/FR/NR/d1/c9/38/20498897/1507-1/tsp20261130072942/Murdoku-l-original-version-francaise.jpg',
      link: 'https://www.fnac.com/a23274310/Manuel-Garand-Murdoku-l-original-version-francaise',
      price: '14,90 €',
      reserved: false
    }
  ];

  toggleReserved(gift: Gift) {
    gift.reserved = !gift.reserved;
  }
}
