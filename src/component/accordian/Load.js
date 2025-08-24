import { useState } from "react";
import Data from "./Data";
import './style.css';


export default function Load() {
    const [selected, setSelected] = useState(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState(false);
    const [multi, setMulti] = useState([]);

    const handleSingleSelect = (DataId) => {

        setSelected(DataId === selected ? null : DataId);
    }
    const handleMultiSelection = (DataId) => {
        let cpMulti = [...multi];
        const findIndexOfDataId =cpMulti.indexOf(DataId);
        
        if(findIndexOfDataId === -1) cpMulti.push(DataId)
        else cpMulti.splice(findIndexOfDataId,1)

        setMulti(cpMulti)
        console.log(findIndexOfDataId,multi);

    }
    return (<>
        <div className="wraper">
            <button onClick={() => { setEnableMultiSelection(!enableMultiSelection) }}>Enable Multi Selection</button>
            <div className="accordian">
                {
                    Data && Data.length !== 0 ?
                        Data.map((data) => <div onClick={enableMultiSelection ? () => handleMultiSelection(data.id) : () => handleSingleSelect(data.id)} className="item">
                            <div className="title">
                                <h3>{data.title}</h3><span>+</span>
                            </div>
                            <div className="content">
                               {
                                enableMultiSelection ? 
                                multi.indexOf(data.id) !== -1 && <p>{data.content}</p>
                                :selected === data.id &&<p>{data.content}</p>
                               }
                                {/* {
                                    selected === data.id || multi.indexOf(data.id)!== -1?
                                        <p>{data.content}</p>
                                        : null
                                } */}
                            </div>
                        </div>)
                        : <h2>Data Not Found</h2>
                }
            </div>
        </div>
    </>);
}