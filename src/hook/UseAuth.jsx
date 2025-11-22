import React from "react";
import { use } from "react";
import {AuthContext} from '../context/AuthContext/AuthContext'
const UseAuth = () => {
  const authinfo = use(AuthContext);
  return authinfo
  ;
};

export default UseAuth;
