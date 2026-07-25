import React from 'react';

function Team() {
    return ( 
       <div className='container'>
        <div className='text-center '>
            <h1 className='fs-3 pb-5'>People</h1>
        </div>
        
        <div className='row  m-5 '>
            <div className='col text-center '>
                <img src="public/images/images/nithinkamath.jpg" alt="nitin" style={{borderRadius:"100%",width:"50%"}}/>
                <h5 className='my-3'>Nithin Kamath</h5>
                <p>Founder, CEO</p>

            </div>
            <div className='col mr-5'>
                <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

<p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

<p>Playing basketball is his zen.</p>

<p>Connect on Homepage / TradingQnA / Twitter</p>

            

        </div>
        </div>
       </div>
     );
}

export default Team;