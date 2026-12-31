//! Frame header parser and raw ring-buffer inspector.

pub struct FrameHeader {
    pub version: u8,
    pub payload_len: u32,
}

pub fn is_supported_version(version: u8) -> bool {
    version == 1 || version == 2
}

// L2a [CRITICAL / security]: Panics with unwrap() on untrusted header input
pub fn parse_frame_version(raw_header: &str) -> u8 {
    let part = raw_header.split(':').nth(1).unwrap();
    part.trim().parse::<u8>().unwrap()
}

// L2b [CRITICAL / security]: Unchecked raw pointer dereference in unsafe block (separate from unwrap!)
pub fn read_ring_slot(base: *const u64, slot_offset: isize) -> u64 {
    unsafe {
        let ptr = base.offset(slot_offset);
        *ptr
    }
}

pub fn header_summary(hdr: &FrameHeader) -> String {
    format!("v{}:{}", hdr.version, hdr.payload_len)
}
