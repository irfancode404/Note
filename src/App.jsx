import { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { IoAddSharp } from "react-icons/io5";
import { AiOutlineClose } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdDeleteOutline } from "react-icons/md";
const App = () => {
  // Login
  //-------------------------------
     // State
      const [show,setshow] = useState(false);
      const [value,setvalue] = useState(
        JSON.parse(localStorage.getItem("value")) || ""
      );
      const [arr,setarr] = useState(
        JSON.parse(localStorage.getItem("MyNotes")) || []
      );
      const [bg,setbg] = useState("bg-yellow-400");
      const [search,setsearch] = useState("");
    // State End
 //--------------------------------
 // Start Logic and Functions
 //--------------------------------
          // All Functions 

             // 1 function show colors or Not
              const Showcolors = () => {
                 setshow(!show);
              }
              // 1 End

              //2 function set Note bg color 
             const SetNotecolor = (Mychoose) => {
                const newNote = {
                text: value,
                color: Mychoose,
             };

            setarr([...arr, newNote]);
            setvalue("");
};
              // 2 End


              // 3 Delete All Notes
              const DeleteAll = () => {
                const Myreson = confirm("Are you sure you want to delete all notes?");
                if(Myreson == true){  
                 setarr([]);
                }
              }
            
          // End All Functions

          const UpdateNote = (index, newText) => {
            const updatedNotes = [...arr];
            updatedNotes[index].text = newText;
            setarr(updatedNotes);
          }


          // Single Note Delete

          const Onedelete = (myindex) => {
            const mydelete = arr.filter((_,i) => i !== myindex);
            return setarr(mydelete);
          }

        
  //--------------------------------
  // End Logic and Functions
  //--------------------------------
  // Extra Login
    useEffect(() => {
      localStorage.setItem("MyNotes", JSON.stringify(arr));
      localStorage.setItem("value", JSON.stringify(value));
    },[arr,value])
  // End Extra Login
  //-------------------------------
  // Degining UI
  return(
    <div>
     <div className="border-0 h-180 m-2 bg-white shadow-2xl rounded-3xl">
      {/**Start */}
      {/** Search */}
           <div className="border-0 h-20 flex justify-center gap-10 md:justify-evenly lg:justify-evenly items-center">
                <h1 className="ml-10 font-sans font-bold">Docket</h1>
                <div className="border-0 flex justify-center items-center">
                  <CiSearch className="relative top-0 left-10 text-2xl"/>
                  <input type="text" className="border-0 outline-0 w-40 md:w-100 lg:w-200 h-15 p-5 pl-12 placeholder:font-sans" placeholder="Search" value={search} onChange={(e) => setsearch(e.target.value)}/>
                </div>
           </div>


    {/** Add Todo */}
           <div className="border-0 h-160 flex justify-center items-start flex-row">
            {/**Add Button */}
               <div className="border-0 h-110 w-75 md:w-50 lg:w-45 flex justify-evenly items-center flex-col">
                  <button className={`${show == false ? "rotate-0 scale-110 bg-black" : "rotate-45 scale-100 bg-black"} lg:h-20 border-2 lg:w-20 md:w-18 md:h-18 w-10 h-10 rounded-full bg-black text-white text-2xl lg:text-4xl cursor-pointer flex justify-center items-center transition-transform duration-300`} title="Add Note" onClick={() => Showcolors()}>{show == false ? <IoAddSharp /> : <IoAddSharp />}</button>
                  {/** Color Show */}
                  <div className={`${show == false ? 'hidden' : 'flex'} border-0 animate-pulse w-20 h-70 flex justify-center items-center flex-col gap-5`}>
                        <button className="border-0 w-5 h-5 rounded-full cursor-pointer bg-yellow-400" onClick={() => SetNotecolor("bg-yellow-400")}></button>
                        <button className="border-0 w-5 h-5 rounded-full cursor-pointer bg-red-400" onClick={() => SetNotecolor("bg-red-400")}></button>
                        <button className="border-0 w-5 h-5 rounded-full cursor-pointer bg-indigo-500" onClick={() => SetNotecolor("bg-indigo-500")}></button>
                        <button className="border-0 w-5 h-5 rounded-full cursor-pointer bg-blue-300" onClick={() => SetNotecolor("bg-blue-300")}></button>
                        <button className="border-0 w-5 h-5 rounded-full cursor-pointer bg-lime-400" onClick={() => SetNotecolor("bg-lime-400")}></button>
                        <button className="text-3xl cursor-pointer" onClick={() => DeleteAll()}><MdDelete /></button>
                  </div>
               </div>

              {/** Add button End */}
      
               
               <div className="border-0 h-160 w-390 flex justify-center items-start flex-row flex-wrap relative overflow-auto">
                    {
                      arr.filter((data) => data.text.toLowerCase().includes(search.toLowerCase())).map((data,index) => {
                        return(
                           <>
                             <div className={`${data.color} m-5 border-0 h-60 w-50 md:h-70 md:w-70 lg:h-85 lg:w-100 rounded-2xl flex justify-center flex-col p-2 items-center relative overflow-auto shadow-2xl`} key={index}>
                               <textarea className="h-50 w-38 border-0 outline-0 resize-none text-black text-sm md:text-2xl font-medium md:h-60 md:w-60 lg:h-65 lg:w-95" placeholder="Write a note..." value={data.text} onChange={(e) => UpdateNote(index, e.target.value)}></textarea>
                               <div className="border-0 w-40 h-16 md:w-60 lg:w-95 flex justify-center items-center gap-4 md:justify-center md:gap-10 lg:justify-between">
                                  <h1 className="font-medium md:font-bold lg:font-bold text-sm lg:ml-5">{new Date().toDateString()}</h1>
                                   <button className="text-2xl lg:mr-5 bg-black text-white border-0 h-10 w-10 rounded-full flex justify-center items-center cursor-pointer active:bg-gray-800" title="Single Delete" onClick={() => Onedelete(index)}><MdDeleteOutline /></button>
                               </div>
                             </div>
                           </>
                        )
                      })
                    }
               </div>
           </div>

     </div>
    {/** End Todo */}



     {/** End */}
    </div>
  )
}

export default App;