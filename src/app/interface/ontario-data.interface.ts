export interface OntarioRecord {
  outbreak_group: string;
  date: string;
  number_ongoing_outbreaks: number;
}

export interface OntarioData {
  records: OntarioRecord[];
}
