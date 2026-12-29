package org.prepstack.lld.foundations;

// teaching:start contract
public interface EntryGate {
    /**
     * Allocates one free spot and returns its ticket.
     * Rejects a null vehicle, an already parked vehicle or a full lot.
     * Rejection leaves active tickets unchanged.
     */
    ParkingLot.Ticket enter(VehicleId vehicle);

    /** Closes an active ticket once; returns false for any inactive ticket ID. */
    boolean exit(long ticketId);
}
// teaching:end contract
