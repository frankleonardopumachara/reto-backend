export interface CountryHandler {
  process(message: any): Promise<void>;
}
