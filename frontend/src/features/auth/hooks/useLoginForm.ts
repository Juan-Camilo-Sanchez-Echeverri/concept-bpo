import { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const useLoginForm = () => {
  const [slug, setSlug] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({
    slug: false,
    email: false,
    password: false,
  });

  const isSlugValid = slug.trim().length > 0;
  const isEmailValid = EMAIL_REGEX.test(email.trim());
  const isPasswordValid = password.length >= 4;
  const isFormValid = isSlugValid && isEmailValid && isPasswordValid;

  const touchAll = () => {
    return setTouched({ slug: true, email: true, password: true });
  };

  return {
    values: { slug, email, password },
    setSlug,
    setEmail,
    setPassword,
    touched,
    setTouched,
    touchAll,
    validity: { isSlugValid, isEmailValid, isPasswordValid, isFormValid },
  };
};
