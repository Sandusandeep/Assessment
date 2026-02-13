import logo from "./logo.svg";
import "./App.css";
import { useState, useId } from "react";

function App() {
  const [data, setData] = useState([
    {
      id: "electronics",
      label: "Electronics",
      value: 1500, //this value needs to be calculated from the children values (800+700)
      children: [
        {
          id: "phones",
          label: "Phones",
          value: 800,
        },
        {
          id: "laptops",
          label: "Laptops",
          value: 700,
        },
      ],
    },
    {
      id: "furniture",
      label: "Furniture",
      value: 1000, //this need to be calculated from the children values (300+700)
      children: [
        {
          id: "tables",
          label: "Tables",
          value: 300,
        },
        {
          id: "chairs",
          label: "Chairs",
          value: 700,
        },
      ],
    },
  ]);

  const [variance, setVariance] = useState([
    { variance: 0, children: [{ variance: 0 }, { variance: 0 }] },
    { variance: 0, children: [{ variance: 0 }, { variance: 0 }] },
  ]);
  const [input, setInput] = useState(null);
  let varianceVal = [];
  let final = [];
  function inputChange(input, label, value) {
    if (input === null || input === 0) return 0;
    console.log("val", value, input, input);

    let calAlloc = (input / 100) * value + value; // calculated value for allocation %
    //let calVal =
    calAlloc = Math.round(calAlloc);
    varianceVal = data.filter((item, index) => {
      if (item.label === label) {
        item.variance = input;
        item.value = calAlloc;
      }
      for (let i of item.children) {
        console.log("child");
        if (i.label === label) {
          i.variance = input;
          i.value = calAlloc;
        }
      }
    });
    // setData((prev) => [...prev], variance);
    setData((prev) => [...prev], variance);
    console.log(data);
  }

  function onAllocate() {}
  function onval() {
    final = data.filter((item, index) => {
      let total = 0;
      let variance = 0;
      let val = item.value;
      console.log("onval", data);
      for (let i of item.children) {
        console.log("child");
        // if (i.variance !== undefined) {
        total = total + i.value;
        // } else {
        // }
      }
      console.log("total ", total, val);
      variance = ((total - val) / val) * 100;
      variance = variance.toFixed(2);
      console.log("variance ", variance);
      item.variance = variance;
      item.value = total;
    });
    setData((prev) => [...prev], final);
  }
  return (
    <div className="App">
      <h1>HIERARCHICAL TABLE WEBSITE:</h1>

      <table className="Main-table">
        <thead>
          <th>Label</th>
          <th>Value</th>
          <th className="input-box">Input</th>
          <th>Allocation %</th>
          <th>Allocation Val</th>
          <th>Variance %</th>
        </thead>
        {data.map((item, index) => (
          <tbody>
            <td>
              <tr key={item.id}>{item.label}</tr>
              {item.children.map((iVal, id) => (
                <tr key={iVal.id} className="label-child">
                  --{iVal.label}
                </tr>
              ))}
            </td>
            <td>
              <tr key={item.id}>{item.value}</tr>
              {item.children.map((iVal, id) => (
                <tr className="label-child" key={iVal.id}>
                  {iVal.value}
                </tr>
              ))}
            </td>
            <td className="input-box">
              <tr key={item.id} className="input-box">
                {
                  <input
                    type="Number"
                    onChange={(e) => setInput(e.target.value)}
                  />
                }
              </tr>
              {item.children.map((iVal, id) => (
                <tr className="label-child" key={iVal.id}>
                  {
                    <input
                      onChange={(e) => {
                        setInput(e.target.value);
                      }}
                    />
                  }
                </tr>
              ))}
            </td>
            <td>
              <tr key={item.id}>
                <button
                  onClick={() => {
                    inputChange(input, item.label, item.value);
                  }}
                >
                  button1
                </button>
              </tr>
              {item.children.map((iVal, id) => (
                <tr className="label-child" key={iVal.id}>
                  <button
                    onClick={() => {
                      inputChange(input, iVal.label, iVal.value);
                    }}
                  >
                    button1
                  </button>
                </tr>
              ))}
            </td>
            <td>
              <td>
                <tr key={item.id}>
                  <button
                    onClick={() => {
                      onval();
                    }}
                  >
                    button2
                  </button>
                </tr>
                {item.children.map((iVal, id) => (
                  <tr className="label-child" key={iVal.id}>
                    <button
                      onClick={() => {
                        onval();
                      }}
                    >
                      button2
                    </button>
                  </tr>
                ))}
              </td>
            </td>
            <td>
              <tr key={item.id}>
                <p>{item.variance !== undefined ? item.variance : 0} %</p>
              </tr>
              {item.children.map((iVal, id) => (
                <tr key={iVal.id} className="label-child">
                  <p>{iVal.variance !== undefined ? iVal.variance : 0} %</p>
                </tr>
              ))}
            </td>
          </tbody>
        ))}
      </table>
    </div>
  );
}

export default App;
