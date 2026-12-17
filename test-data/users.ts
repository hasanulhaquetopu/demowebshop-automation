/** Static test data. Dynamic data (new customers) comes from utils/dataFactory.ts */
export const invalidLogin = {
  email: 'not.a.customer.qa@example.com',
  password: 'WrongPass@123',
  expectedError: 'Login was unsuccessful. Please correct the errors and try again.',
  expectedReason: 'No customer account found',
};
