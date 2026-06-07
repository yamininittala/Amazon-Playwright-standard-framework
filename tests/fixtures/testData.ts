export interface ProductFixtures {
  laptop: string;
  headphones: string;
}

export interface CreateUserPayload {
  name: string;
  username: string;
  email: string;
}

export interface UserApiFixtures {
  validUserId: number;
  missingUserId: number;
  createUserPayload: CreateUserPayload;
}

export const products: ProductFixtures = {
  laptop: 'laptop',
  headphones: 'wireless headphones'
};

export const usersApi: UserApiFixtures = {
  validUserId: 1,
  missingUserId: 9999,
  createUserPayload: {
    name: 'QA Automation Candidate',
    username: 'playwright_tester',
    email: 'qa.automation@example.com'
  }
};
