import {useState } from 'react';

const NAME_REGEX = /^[a-zA-Z\s'-]{2,50}$/;
const PHONE_ID_REGEX = /^(?:\+62|62|0)8[1-9][0-9]{7,10}$/;
const CITY_REGEX = /^[a-zA-Z\s-]{2,50}$/;
const CODE_POS = /^[0-9]{5}$/;

function LatihanForm() {
    const [values, setValues] = useState();
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    // const [sub]
    return(
        <div>
            <input type="text" />
        </div>
    )
}

export default LatihanForm;