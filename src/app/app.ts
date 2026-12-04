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
      name: 'Murdoku© l\'original (version française)',
      image: 'https://static.fnac-static.com/multimedia/PE/Images/FR/NR/d1/c9/38/20498897/1507-1/tsp20261130072942/Murdoku-l-original-version-francaise.jpg',
      link: 'https://www.fnac.com/a23274310/Manuel-Garand-Murdoku-l-original-version-francaise',
      price: '14,90 €',
      reserved: false
    }, {
      id: 2,
      name: 'Glaçons en granit (4 ou même 2 suffisent)',
      image: 'https://www.natureetdecouvertes.com/fstrz/r/s/cache.natureetdecouvertes.com/Medias/Images/Articles/61181750/61181750-coffret-6-gla-ons-en-granit_P1.jpg?width=794&height=794&frz-v=966',
      link: 'https://www.natureetdecouvertes.com/deco-maison/cuisine-arts-table/ustensiles/coffret-6-glacons-en-granit-61181750',
      reserved: false
    }, {
      id: 3,
      name: 'Crimes en images',
      image: 'https://static.fnac-static.com/multimedia/PE/Images/FR/NR/8e/19/dc/14424462/1540-1/tsp20260221075329/Crimes-en-images.jpg',
      link: 'https://www.fnac.com/a17046984/Modesto-Garcia-Crimes-en-images',
      price: '19,95 €',
      reserved: false
    }, {
      id: 4,
      name: 'Enigmes à tous les étages (N\'importe quel tome)',
      image: 'https://static.fnac-static.com/multimedia/PE/Images/FR/NR/cd/ff/16/1507277/1540-1/tsp20260527081807/Enigmes-a-tous-les-etages-Tome-01.jpg',
      link: 'https://www.fnac.com/a1507277/Enigmes-a-Tous-les-Etages-Tome-1-Enigmes-a-tous-les-etages-Tome-1-Coupables-en-pagaille-Paul-Martin',
      price: '12,90 €',
      reserved: false
    }, {
      id: 5,
      name: 'Escape box (N\'importe quel modèle de la marque WOODEN.CITY)',
      image: 'https://m.media-amazon.com/images/I/91VI0eiWGBL._AC_AIweblab1378949,T2_FMavif_SF320,320_PQ70_.jpg?aicid=productui-image-1',
      link: 'https://www.amazon.fr/WOODEN-CITY-Escape-Casse-t%C3%AAte-Monter-adulte/dp/B0HFS6YRMJ',
      reserved: false
    }, {
      id: 6,
      name: 'Escape box (N\'importe quel modèle de la marque iDventure)',
      image: 'https://m.media-amazon.com/images/I/71Fk+IAkwvL._AC_AIweblab1378949,T2_FMavif_SF320,320_PQ70_.jpg?aicid=productui-image-1',
      link: 'https://www.amazon.fr/iDventure-Cluebox-d%C3%A9licate-brainteaser-s%C3%A9quentiels/dp/B09X4GXHPL',
      reserved: false
    }, {
      id: 7,
      name: 'Puzzle twist: Cheeky fox',
      image: 'https://iello.fr/wp-content/uploads/2026/09/iello-puzzle-twist-1000p-chicky-fox-fr-sortie-04-09-2026-740x740.jpg',
      link: 'https://www.fnac.com/Puzzle-1000-pieces-Iello-Twist-Chicky-Fox/a23167327/w-4',
      price: '18,99 €',
      reserved: false
    }, {
      id: 8,
      name: 'Maquette Gunpla (n\'importe quel modèle marqué "MG 1/100")',
      image: 'https://m.media-amazon.com/images/I/71HmyZt+HiL._AC_SX425_.jpg',
      link: 'https://www.amazon.fr/Gunpla-Bandai-Maquette-BARBATOS-Construire/dp/B07VWMT949',
      reserved: false
    }, {
      id: 9,
      name: 'Oreiller Emma original adapt',
      image: 'https://eu-images.contentstack.com/v3/assets/blt167b24547e5b1906/bltbae1c343d4d35d11/6622714bb130515e7345519b/Oreiller_Original.jpg?format=auto&quality=80&width=1280&disable=upscale&crop=16:9',
      link: 'https://www.emma.fr/oreillers/oreiller-emma-original-adapt/',
      reserved: false
    }, {
      id: 10,
      name: 'Nifeliz Moteur Turbofan Maquette à Construire',
      image: 'https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/818KLOb4EcL._AC_SL1500_.jpg',
      link: 'https://www.amazon.fr/Nifeliz-Technologie-construction-Collectionner-NF10317/dp/B0FL6NRGFB',
      price: '130 €',
      reserved: false
    }, 
  ];

  toggleReserved(gift: Gift) {
    gift.reserved = !gift.reserved;
  }
}
