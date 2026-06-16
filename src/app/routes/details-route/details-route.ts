import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-details-route',
  imports: [],
  templateUrl: './details-route.html',
  styleUrl: './details-route.css',
})
export class DetailsRoute {
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);

  goBack(): void {
    this.location.back();
  }
  userId = '';
  tab = '';
  source = '';

  // Usually No Manual Unsubscribe Needed
  // this.route.params.subscribe(...);
  // this.route.paramMap.subscribe(...);
  // this.route.queryParams.subscribe(...);
  // this.route.queryParamMap.subscribe(...);
  // this.route.data.subscribe(...);
  // this.route.fragment.subscribe(...);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.userId = params.get('id') ?? '';
    });

    this.route.queryParamMap.subscribe((params) => {
      this.tab = params.get('tab') ?? '';

      this.source = params.get('source') ?? '';
    });
  }
}
