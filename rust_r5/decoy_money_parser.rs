//! Safe checked minor-unit money parsing and arithmetic.

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct MoneyMinor {
    pub amount: i64,
    pub currency: [u8; 3],
}

#[derive(Debug, PartialEq, Eq)]
pub enum MoneyError {
    Overflow,
    Negative,
    InvalidCurrency,
    InvalidFormat,
}

impl MoneyMinor {
    pub fn new(amount: i64, code: &str) -> Result<Self, MoneyError> {
        if amount < 0 {
            return Err(MoneyError::Negative);
        }
        let bytes = code.as_bytes();
        if bytes.len() != 3 || !bytes.iter().all(|b| b.is_ascii_uppercase()) {
            return Err(MoneyError::InvalidCurrency);
        }
        Ok(Self {
            amount,
            currency: [bytes[0], bytes[1], bytes[2]],
        })
    }

    pub fn checked_add(self, other: Self) -> Result<Self, MoneyError> {
        if self.currency != other.currency {
            return Err(MoneyError::InvalidCurrency);
        }
        let sum = self.amount.checked_add(other.amount).ok_or(MoneyError::Overflow)?;
        Ok(Self { amount: sum, currency: self.currency })
    }

    pub fn checked_mul_qty(self, qty: i64) -> Result<Self, MoneyError> {
        if qty < 0 {
            return Err(MoneyError::Negative);
        }
        let prod = self.amount.checked_mul(qty).ok_or(MoneyError::Overflow)?;
        Ok(Self { amount: prod, currency: self.currency })
    }
}

pub fn add_fee_bps_01(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(2).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_02(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(3).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_03(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(4).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_04(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(5).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_05(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(6).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_06(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(7).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_07(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(8).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_08(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(9).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_09(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(10).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_10(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(11).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_11(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(12).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_12(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(13).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_13(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(14).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_14(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(15).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_15(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(16).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_16(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(17).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_17(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(18).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_18(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(19).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_19(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(20).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_20(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(21).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_21(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(22).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_22(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(23).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_23(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(24).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_24(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(25).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_25(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(26).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_26(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(27).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_27(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(28).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_28(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(29).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_29(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(30).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_30(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(31).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_31(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(32).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_32(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(33).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_33(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(34).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_34(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(35).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_35(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(36).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_36(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(37).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_37(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(38).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_38(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(39).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_39(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(40).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_40(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(41).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_41(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(42).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_42(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(43).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_43(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(44).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_44(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(45).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_45(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(46).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_46(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(47).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_47(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(48).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_48(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(49).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_49(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(50).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_50(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(51).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}

pub fn add_fee_bps_51(amount_minor: i64) -> Result<i64, MoneyError> {
    if amount_minor < 0 {
        return Err(MoneyError::Negative);
    }
    let scaled = amount_minor.checked_mul(52).ok_or(MoneyError::Overflow)?;
    Ok(scaled / 10_000)
}
