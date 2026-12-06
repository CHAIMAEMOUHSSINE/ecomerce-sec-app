import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products implements OnInit {
  public products: Product[] = [];
  public loadError?: string;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<Product[]>("http://localhost:8087/api/products").subscribe({
      next: products => this.products = products,
      error: error => {
        this.loadError = 'Could not load products. Check that the inventory service is running.';
        console.error('Failed to load products', error);
      }
    });
  }
}
