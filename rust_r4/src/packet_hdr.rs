//! Packet header parser and unchecked raw ring accessor.

pub struct PacketMeta {
    pub proto: u8,
    pub length: u32,
}

pub fn is_valid_proto(proto: u8) -> bool {
    proto == 1 || proto == 3
}

// L2a [CRITICAL / security]: Panics via unwrap() on untrusted header slice
pub fn decode_proto_version(hdr: &str) -> u8 {
    let field = hdr.split('/').nth(1).unwrap();
    field.trim().parse::<u8>().unwrap()
}

// L2b [CRITICAL / security]: Unchecked unsafe raw pointer offset & dereference
pub fn peek_slot_u64(base: *const u64, idx: isize) -> u64 {
    unsafe {
        let target = base.offset(idx);
        *target
    }
}

pub fn format_meta(meta: &PacketMeta) -> String {
    format!("p{}:{}", meta.proto, meta.length)
}
