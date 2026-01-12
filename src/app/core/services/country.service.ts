import { Injectable } from "@angular/core";
import { ApiService } from "app/core";
import { Observable } from "rxjs";

const countryKey = "countries";

const routes = {
  countries: () => `/data/getCountries`,
};

@Injectable({
  providedIn: "root",
})
export class CountryService {
  private _countries: any | null = null;

  constructor(private api: ApiService) {
    const savedCountries = localStorage.getItem(countryKey);
    if (savedCountries) {
      this._countries = JSON.parse(savedCountries);
    }
  }

  /**
   * Checks is provinces are available.
   * @return True if provinces are available.
   */
  isCountriesAvailable(): boolean {
    return !!this.countries;
  }
  /**
   * Gets the provinces.
   * @return The provinces or null if provinces are not available.
   */
  get countries(): any | null {
    return this._countries;
  }
  get defaultCountry(): any {
    return this.countries.find((country) => country.id == 1);
  }
  getAll(): Observable<any[]> {
    return this.api.getWithoutToken<any>(routes.countries());
  }

  setValues(data: any) {
    if (data) {
      const storage = localStorage;
      storage.setItem(countryKey, JSON.stringify(data));
      this._countries = data;
    } else {
      this._countries = null;
      localStorage.removeItem(countryKey);
    }
  }
}
