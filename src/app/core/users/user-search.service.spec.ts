import { UserSearchService } from './user-search.service';

describe('UserSearchService', () => {
  it('stores the current search id', () => {
    const service = new UserSearchService();
    expect(service.searchId()).toBeNull();
    service.setSearchId(3);
    expect(service.searchId()).toBe(3);
    service.setSearchId(null);
    expect(service.searchId()).toBeNull();
  });
});
