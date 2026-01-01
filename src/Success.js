import { useState, useRef } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
function Success(){
       const rName = useRef();
       const rCompany = useRef();
       const rCtc = useRef();

      const [ name, setName ] = useState("");
      const [ company, setCompany ] = useState("");
      const [ ctc, setCtc ] = useState("");
      const [ msg, setMsg ] = useState("");

      const hName = (event) => { setName(event.target.value);}
      const hCompany = (event) => { setCompany(event.target.value);}
      const hCtc = (event) => { setCtc(event.target.value);}

      const save = (event) =>{
                            event.preventDefault();

                           if(name === "")
                          {
                              toast.error("Name should not be empty");
                             setMsg("");
                             rName.current.focus();
                             return;
                         }

                        
                           if(company === "")
                          {
                              toast.error("Company name should not be empty");
                             setMsg("");
                             rCompany.current.focus();
                             return;
                         }

                       
                           if(ctc === "")
                          {
                              toast.error("CTC should not be empty");
                             setMsg("");
                             rCtc.current.focus();
                             return;
                         }

                      let  url = "https://ss-backend-e8m8.onrender.com/save";
                      let data ={ name, company, ctc };
                     axios.post(url, data)
                     .then( res => {
                                  setMsg("Congrats");
                                  setTimeout(() => setMsg(""), 2000);
                                  setName("");
                                  setCompany("");
                                  setCtc("");
                                 rName.current.focus();
                                      })
                      .catch(err => {
                                  setMsg("issue"  +err);
                                      });
        
                        


}


       
return(
<>
  <ToastContainer/>
 <br/>
  <h1>Success Story</h1>
<br/>
<div className="ff">
  <form onSubmit = { save }>
     <input type="text"   placeholder="Enter Name" ref = { rName }  onChange = { hName } value = { name }/>
  <br/><br/>
     <input type="text"   placeholder="Enter Company Name" ref = { rCompany }  onChange = { hCompany } value = { company }/>
<br/><br/>
    <input type="number" step="0.01"   placeholder="Enter CTC" ref = { rCtc }  onChange = { hCtc } value = { ctc }/>
<br/><br/><br/>
     <input type="submit" className="btn"/>
<br/><br/>
  </form>
  <h2>{ msg }</h2>
</div>
</>
);
}
export default Success;