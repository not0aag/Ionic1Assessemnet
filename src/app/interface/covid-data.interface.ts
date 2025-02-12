export interface CovidData {
  totalCases: string;
  deathsToday: string;
  activeCases: string;
  totalDeaths: string;
}

export interface StatusData {
  total_doses: number;
  total_vaccinated: number;
  daily_doses: number;
}

export interface CanadaRecord {
  pruid: string;
  prname: string;
  prnameFR: string;
  date: string;
  reporting_week: string;
  reporting_year: string;
  update: string;
  totalcases: string;
  numtotal_last7: string;
  ratecases_total: string;
  numdeaths: string;
  numdeaths_last7: string;
  ratedeaths: string;
  ratecases_last7: string;
  ratedeaths_last7: string;
  numtotal_last14: string;
  numdeaths_last14: string;
  ratetotal_last14: string;
  ratedeaths_last14: string;
  avgcases_last7: string;
  avgincidence_last7: string;
  avgdeaths_last7: string;
  avgratedeaths_last7: string;
}
