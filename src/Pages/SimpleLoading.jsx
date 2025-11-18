import React from 'react';
import MyContainer from '../Components/MyContainer';
import { Atom } from 'react-loading-indicators';

const SimpleLoading = () => {
    return (
        <MyContainer className='flex justify-center items-center'>
            <Atom color="#32cd32" size="medium" text="loading..." textColor="" />
        </MyContainer>
    );
};

export default SimpleLoading;