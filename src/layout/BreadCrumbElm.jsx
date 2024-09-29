import React from 'react';
import { Breadcrumb } from 'antd';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { upperFirst } from '../utils/helpers';

const menuItems = [
  { key: '/', label: 'Dashboard' },
  { key: '/events-management', label: 'Events Management' },
  { key: '/tickets-management', label: 'Tickets Management' },
  { key: '/mass-notification/options', label: 'Options' },
  { key: '/artists-management', label: 'Artists Management' },
  { key: '/support', label: 'Support' },
  { key: '/settings/profile', label: 'Profile' },
];

const BreadCrumbElm = () => {
  const location = useLocation();
  const pathSnippets = location.pathname.split('/').filter(i => i);
  console.log(pathSnippets)
  const breadcrumbItems = [
    {
      title: <Link to="/">Home</Link>,
      key: 'home',
    },
    ...pathSnippets.map((snippet, index) => {
      const url = `/${pathSnippets.slice(0, index + 1).join('/')}`;
      const menuItem = menuItems.find(item => item.key === url);
      return menuItem
        ? { title: <Link to={menuItem.key}>{menuItem.label}</Link>, key: url }
        : { title: upperFirst(snippet), key: url }; // fallback if no matching menu item
    }),
  ];

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className='mt-3'>
        <Outlet />
      </div>
    </>
  );
};

export default BreadCrumbElm;
