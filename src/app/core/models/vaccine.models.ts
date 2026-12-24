export interface VaccineRecord {
  report_date: string;
  previous_day_total_doses_administered: number | null;
  previous_day_at_least_one: number | null;
  previous_day_fully_vaccinated: number | null;
  previous_day_3doses: number | null;
  total_doses_administered: number | null;
  total_individuals_at_least_one: number | null;
  total_individuals_partially_vaccinated: number | null;
  total_doses_in_fully_vaccinated_individuals: number | null;
  total_individuals_fully_vaccinated: number | null;
  total_individuals_3doses: number | null;
}

export interface VaccineSnapshot {
  date: string;
  dailyDoses: number | null;
  dailyAtLeastOne: number | null;
  dailyFullyVaccinated: number | null;
  dailyThirdDoses: number | null;
  totalDoses: number | null;
  totalAtLeastOne: number | null;
  totalPartiallyVaccinated: number | null;
  totalFullyVaccinated: number | null;
  totalThirdDoses: number | null;
}
