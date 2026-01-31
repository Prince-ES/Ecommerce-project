import { describe, it, expect, vi, beforeEach } from 'vitest';
import {render, within, screen} from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router';
import { PaymentSummary } from './PaymentSummary';
import userEvent from '@testing-library/user-event';
import axios from 'axios';

vi.mock('axios');

describe('PaymentSummary component', () => {
  let paymentSummary;
  let loadCart;
  let user;  

  beforeEach(() => {
    paymentSummary = {
      totalItems: 3,
      productCostCents: 4275,
      shippingCostCents: 499,
      totalCostBeforeTaxCents: 4774,
      taxCents: 477,
      totalCostCents: 5251
    };

    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it('displays correct details', () => {

    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
      </MemoryRouter>
    );

    expect(
      screen.getByText('Items 3:')
    ).toBeInTheDocument();

    expect(
      within(screen.getByTestId('itemCost')).getByText('$42.75')
    ).toBeInTheDocument();

    expect(
      screen.getByTestId('shippingCost')
    ).toHaveTextContent('$4.99');

    expect(
      screen.getByTestId('beforeTaxCost')
    ).toHaveTextContent('$47.74');

    expect(
      screen.getByTestId('taxCost')
    ).toHaveTextContent('$4.77');

    expect(
      screen.getByTestId('orderTotalCost')
    ).toHaveTextContent('$52.51');
  });

  it('places an order',async ()=>{
    function Location(){
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>
    }
    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
        <Location/>
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId('placeOrder');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');
  })
});