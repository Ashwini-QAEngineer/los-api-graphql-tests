import { GraphQLClient, gql } from 'graphql-request';

const client = new GraphQLClient('https://countries.trevorblades.com/');

describe('LOS GraphQL API Tests', () => {
  test('Query - countries returns non-empty list', async () => {
    const query = gql`{ countries { code name } }`;
    const data: any = await client.request(query);
    expect(Array.isArray(data.countries)).toBe(true);
    expect(data.countries.length).toBeGreaterThan(0);
  });

  test('Query - single country by code', async () => {
    const query = gql`{ country(code: "DE") { name capital currency } }`;
    const data: any = await client.request(query);
    expect(data.country.name).toBe('Germany');
    expect(data.country.capital).toBe('Berlin');
  });

  test('Query - continent with countries', async () => {
    const query = gql`{ continent(code: "EU") { name countries { code } } }`;
    const data: any = await client.request(query);
    expect(data.continent.name).toBe('Europe');
    expect(data.continent.countries.length).toBeGreaterThan(0);
  });
});
