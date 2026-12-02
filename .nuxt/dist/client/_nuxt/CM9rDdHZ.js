function o(){return{sendConfirmAccountEmail:(e,i,n,a)=>$fetch("/api/email/auth/send-verification",{method:"POST",body:{id:e,email:i,username:n,walletAddress:a}})}}export{o as u};
