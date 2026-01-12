import { Injectable } from '@angular/core';
import map from './map.json';
import data from './data.json';
const chartsKey = 'charts';

@Injectable({
  providedIn: 'root'
})
export class MapService {
  private _map: any | null = null;
  private _data: any | null = null;

  constructor() {
    this._map = map;
    this._data = data;
  }

  /**
   * Checks is provinces are available.
   * @return True if provinces are available.
   */
  isMapAvailable(): boolean {
    return !!this.map;
  }
  /**
   * Gets the provinces.
   * @return The provinces or null if provinces are not available.
   */
  get map(): any | null {
    return this._map;
  }

  get data(): any | null {
    return this._data;
  }
}
