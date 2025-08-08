import React from "react";
import Profile from "./Profile";

export default function Home() {
  const data = [
    {
      title: "For Coders box",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, eius, repellendus molestiae eligendi maxime quod rem aliquid itaque eos exercitationem soluta illum hic, quos aspernatur libero ipsa nam consectetur fugit.",
    },
    {
      title: "For developers box",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, eius, repellendus molestiae eligendi maxime quod rem aliquid itaque eos exercitationem soluta illum hic, quos aspernatur libero ipsa nam consectetur fugit.",
      btn1: " I'm Here",
    },
    {
      title: "Hello Writers",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, eius, repellendus molestiae eligendi maxime quod rem aliquid itaque eos exercitationem soluta illum hic, quos aspernatur libero ipsa nam consectetur fugit.",
    },
    {
      title: "Hello Coders 1",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, eius, repellendus molestiae eligendi maxime quod rem aliquid itaque eos exercitationem soluta illum hic, quos aspernatur libero ipsa nam consectetur fugit.",
      btn1: "Submit Data",
    },
    {
      title: "Hello Coders 1",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, eius, repellendus molestiae eligendi maxime quod rem aliquid itaque eos exercitationem soluta illum hic, quos aspernatur libero ipsa nam consectetur fugit.",
      btn1: "Submit Data",
    },
  ];

  //   data.map((value , index , array) => {
  //     console.log(value , index, array);
  //   });
  //   console.log(data);

  //   const array = [23, 234, 4];

  //   array.map((i)=>{
  //     console.log("hello " , i)
  //   })
  return (
    <>
      <div className="container">
        {/* {array.map((i) => (
        <h1>Hello</h1>
      ))} */}
        {data.map((i, j) => (
          <div className="box">
            <h1>
              {i.title} {j}
            </h1>
            <p>{i.desc}</p>
            <hr />
            <button>{i.btn1 ? i.btn1 : " Hello "}</button>
            <button>Read More</button>
          </div>
        ))}
      </div>
      {/* <Profile profiledata = {data}/> */}
    </>
  );
}
