import { sum } from './sum';
describe('sum.helper.ts', () => {
  it('should sum two number', () => {
    //Arrange
    const num1 = 10;
    const num2 = 20;
    // Act
    const result = sum(num1, num2);
    // Assert
    expect(result).toBe(30);
  });
});
