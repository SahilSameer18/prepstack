package org.prepstack.lld.practice;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import static org.prepstack.lld.practice.Elevator.State;

class ElevatorTest {
    @Test void fifoMovementAndDoorsAreDifferentSteps() {
        var car=new Elevator(5,false);car.request(2);car.request(1);
        assertEquals(new Elevator.Snapshot(1,State.UP,List.of(2,1)),car.step());
        assertEquals(State.DOOR_OPEN,car.step().state());assertEquals(2,car.snapshot().floor());
        assertEquals(State.IDLE,car.step().state());assertEquals(2,car.snapshot().floor());
        assertEquals(new Elevator.Snapshot(1,State.DOOR_OPEN,List.of()),car.step());
    }
    @Test void currentFloorDuplicatesInvalidAndSnapshots() {
        var car=new Elevator(3,false);car.request(0);car.request(0);
        assertEquals(List.of(0),car.snapshot().stops());
        var before=car.snapshot();assertThrows(IllegalArgumentException.class,()->car.request(4));assertEquals(before,car.snapshot());
        assertEquals(State.DOOR_OPEN,car.step().state());assertEquals(0,car.snapshot().floor());
        assertThrows(UnsupportedOperationException.class,()->car.snapshot().stops().clear());
        assertThrows(IllegalArgumentException.class,()->new Elevator(0,false));
    }
    @Test void finiteQueueAndExecutedNearestAlternative() {
        var fifo=new Elevator(5,false);var nearest=new Elevator(5,true);
        fifo.request(4);fifo.request(1);nearest.request(4);nearest.request(1);
        assertEquals(State.UP,fifo.step().state());assertEquals(State.DOOR_OPEN,nearest.step().state());
        for(int i=0;i<20;i++){fifo.step();nearest.step();}
        assertTrue(fifo.snapshot().stops().isEmpty());assertTrue(nearest.snapshot().stops().isEmpty());
    }
}
