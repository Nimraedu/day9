import React from "react";

interface newComponentProps {
  value: number;
  radius: number;
  n: number;
}
const NewComponent = ({ value, radius, n }: newComponentProps) => {
  function divideNumber(value: number): string {
    const divide = value / 2;
    return `${divide}`;
  }
  function areaOfTheCircle(radius: number): number {
    // const result= (Math.PI*radius*radius).toFixed(2)
    // return result
    // return Math.PI*radius*radius;
    return Math.PI * Math.pow(radius, 2);
  }
  function printNumbers(n: number): void {
    for (let i=10 ; i <= n; i--) {
      console.log(10-i);
    }
  }
  printNumbers(10);
  return (
    <div>
      divideNumber:{divideNumber(value)}
      <br />
      Area of the circle:{areaOfTheCircle(7)}
      <br />
      PrintNumber:{printNumbers(n)}
    </div>
  );
};

export default NewComponent;
